import { Flex, Grid } from "antd";
import type { PropsWithChildren } from "react";
import React from "react";

export function OwnBoard({ children }: PropsWithChildren) {
  const childrenArray = React.Children.toArray(children);

  const columns = Math.floor(Math.sqrt(childrenArray.length));

  return (
    // <Flex justify="space-between" wrap>
    //   {children}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${columns}, 1fr)`,
      }}
    >
      {children}
    </div>
  );
}
