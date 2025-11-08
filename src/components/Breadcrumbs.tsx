import { useEffect, useState } from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, Spinner, Text } from "@chakra-ui/react";
import { ChevronRightIcon } from "@chakra-ui/icons";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";

const Breadcrumbs = () => {
  const location = useLocation();
  const [entityName, setEntityName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pathnames = location.pathname.split("/").filter((x) => x);

  useEffect(() => {
    const fetchEntityName = async () => {
      setEntityName(null);
      const supportedEntities = ["organizations", "merchants"];
      for (const entity of supportedEntities) {
        const entityIndex = pathnames.indexOf(entity);
        const entityId = pathnames[entityIndex + 1];

        if (entityIndex !== -1 && entityId && entityId.length > 5 && entityId !== "add") {
          try {
            setLoading(true);
            const res = await axios.get(`http://localhost:3000/${entity}/${entityId}`);
            setEntityName(res.data.name);
            return; // stop after the first match
          } catch {
            setEntityName(entity.slice(0, -1)); // fallback to singular form
          } finally {
            setLoading(false);
          }
        }
      }
    };

    fetchEntityName();
  }, [location.pathname]);

  if (pathnames.length === 0) return null;

  const getDisplayName = (name: string, index: number) => {
    const prev = pathnames[index - 1];
    const isEntityId =
      (prev === "organizations" || prev === "merchants") &&
      name !== "add" &&
      name.length > 5;

    if (isEntityId) {
      return loading ? <Spinner size="xs" /> : entityName || prev.slice(0, -1);
    }

    switch (name) {
      case "organizations":
        return "Organizations";
      case "merchants":
        return "Merchants";
      case "add":
        return "Add";
      case "edit":
        return "Edit";
      default:
        return name.charAt(0).toUpperCase() + name.slice(1);
    }
  };

  return (
    <Breadcrumb spacing="8px" separator={<ChevronRightIcon color="gray.500" />} mb={4}>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;

        const prev = pathnames[index - 1];
        const isEntityId =
          (prev === "organizations" || prev === "merchants") &&
          name !== "add" &&
          name.length > 5;

        return (
          <BreadcrumbItem key={routeTo} isCurrentPage={isLast}>
            {isEntityId ? (
              <Text color="gray.600">{getDisplayName(name, index)}</Text>
            ) : isLast ? (
              <BreadcrumbLink color="gray.600">{getDisplayName(name, index)}</BreadcrumbLink>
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
