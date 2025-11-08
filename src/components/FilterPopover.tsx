// src/components/FilterPopover.tsx
import React, { useState } from "react";
import {
  IconButton,
  Input,
  Button,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  PopoverBody,
  PopoverFooter,
  PopoverHeader,
  PopoverCloseButton,
  useDisclosure,
} from "@chakra-ui/react";
import { Filter } from "lucide-react";

interface FilterPopoverProps {
  label?: string;
  initialValue?: string;
  onApply: (value: string) => void;
}

export const FilterPopover: React.FC<FilterPopoverProps> = ({
  label = "Filter",
  initialValue = "",
  onApply,
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [filterValue, setFilterValue] = useState(initialValue);

  const handleApply = () => {
    onApply(filterValue.trim());
    onClose();
  };

  const handleCancel = () => {
    setFilterValue("");
    onApply("");
    onClose();
  };

  return (
    <Popover isOpen={isOpen} onClose={onClose} placement="bottom-end">
      <PopoverTrigger>
        <IconButton
          aria-label="Filter"
          icon={<Filter size={18} />}
          onClick={onOpen}
          variant="ghost"
          colorScheme={filterValue ? "blue" : "gray"}
        />
      </PopoverTrigger>

      <PopoverContent w="260px">
        <PopoverArrow />
        <PopoverCloseButton />
        <PopoverHeader fontWeight="semibold">{label}</PopoverHeader>
        <PopoverBody>
          <Input
            placeholder="Enter name"
            value={filterValue}
            onChange={(e) => setFilterValue(e.target.value)}
          />
        </PopoverBody>
        <PopoverFooter display="flex" justifyContent="flex-end" gap={2}>
          <Button size="sm" variant="ghost" onClick={handleCancel}>
            Cancel
          </Button>
          <Button size="sm" colorScheme="blue" onClick={handleApply}>
            Apply
          </Button>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  );
};
