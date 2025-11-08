import React, { useRef, useState, useEffect } from "react";
import { Tooltip, Text } from "@chakra-ui/react";

interface TruncatedTextProps {
  children: string;
  maxWidth?: string | number;
}

export const TruncatedText: React.FC<TruncatedTextProps> = ({
  children,
  maxWidth = "200px",
}) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const el = textRef.current;
    if (el) setIsTruncated(el.scrollWidth > el.clientWidth);
  }, [children]);

  const textElement = (
    <Text
      ref={textRef}
      maxW={maxWidth}
      whiteSpace="nowrap"
      overflow="hidden"
      textOverflow="ellipsis"
    >
      {children}
    </Text>
  );

  return isTruncated ? (
    <Tooltip label={children} hasArrow>
      {textElement}
    </Tooltip>
  ) : (
    textElement
  );
};
