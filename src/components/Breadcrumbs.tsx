import { useEffect, useState } from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, Spinner, Text } from "@chakra-ui/react";
import { ChevronRightIcon } from "@chakra-ui/icons";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";

const Breadcrumbs = () => {
  const location = useLocation();
  const [orgName, setOrgName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pathnames = location.pathname.split("/").filter((x) => x);

  useEffect(() => {
    const fetchOrgName = async () => {
      const orgIndex = pathnames.indexOf("organizations");
      const orgId = pathnames[orgIndex + 1];

      if (orgIndex !== -1 && orgId && orgId.length > 10 && orgId !== "add") {
        try {
          setLoading(true);
          const res = await axios.get(`http://localhost:3000/organizations/${orgId}`);
          setOrgName(res.data.name);
        } catch {
          setOrgName("Organization");
        } finally {
          setLoading(false);
        }
      } else {
        setOrgName(null);
      }
    };

    fetchOrgName();
  }, [location.pathname]);

  if (pathnames.length === 0) return null;

  const getDisplayName = (name: string, index: number) => {
    if (pathnames[index - 1] === "organizations" && name !== "add" && name.length > 10) {
      return loading ? <Spinner size="xs" /> : orgName || "Organization";
    }

    switch (name) {
      case "organizations":
        return "Organizations";
      case "add":
        return "Add Organization";
      case "edit":
        return "Edit";
      case "merchants":
        return "Merchants";
      case "users":
        return "Users";
      default:
        return name.charAt(0).toUpperCase() + name.slice(1);
    }
  };

  return (
    <Breadcrumb spacing="8px" separator={<ChevronRightIcon color="gray.500" />} mb={4}>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;

        // ✅ Check if this is the organization name breadcrumb
        const isOrganizationName =
          pathnames[index - 1] === "organizations" &&
          name !== "add" &&
          name.length > 10;

        return (
          <BreadcrumbItem key={routeTo} isCurrentPage={isLast}>
            {isOrganizationName ? (
              // ✅ Render plain text (not clickable)
              <Text color="gray.600" >
                {getDisplayName(name, index)}
              </Text>
            ) : isLast ? (
              <BreadcrumbLink color="gray.600">
                {getDisplayName(name, index)}
              </BreadcrumbLink>
            ) : (
              <BreadcrumbLink as={Link} to={routeTo} color="blue.500">
                {getDisplayName(name, index)}
              </BreadcrumbLink>
            )}
          </BreadcrumbItem>
        );
      })}
    </Breadcrumb>
  );
};

export default Breadcrumbs;
