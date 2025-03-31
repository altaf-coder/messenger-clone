"use client";

import { User } from "@prisma/client";
import Image from "next/image";
import React from "react";
interface AvatarGroupProps {
  users: User[];
}
const AvatarGroup: React.FC<AvatarGroupProps> = ({ users = [] }) => {
  const slicedUsers = users.slice(0, 3);
  const positionMap = {
    0: "absolute top-0 left-3",
    1: "absolute bottom-0 left-3",
    2: "absolute top-0 right-0",
  };

  return (
    <div className="relative h-11 w-11">
      {slicedUsers.map((user, index) => (
        <div
          key={index}
          className={`absolute inline-block rounded-full overflow-hidden h-[21px] w-[21px] ${
            positionMap[index as keyof typeof positionMap]
          }`}
        >
          <Image
            alt="avatar"
            src={user?.image || "/images/placeholder.jpg"}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
};

export default AvatarGroup;
