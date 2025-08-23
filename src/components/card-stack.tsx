import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShineBorder } from "@/components/magicui/shine-border";
import React from "react";

type ShineBorderCardProps = {
  title: string;
  children: React.ReactNode;
  description?: string;
};

export function ShineBorderCard({
  title,
  children,
  description = "Enter your credentials to access your account",
}: ShineBorderCardProps) {
  return (
    <Card className="relative overflow-hidden max-w-[350px] w-full">
      <ShineBorder shineColor={["oklch(72.3% 0.219 149.579)"]} />
      <CardHeader>
        <CardDescription>
          {description}
        </CardDescription>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}
