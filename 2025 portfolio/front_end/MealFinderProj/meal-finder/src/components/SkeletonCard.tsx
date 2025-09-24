import { Card, CardBody, CardFooter, SkeletonText } from "@chakra-ui/react";

type Props = {};

export default function SkeletonCard({}: Props) {
  return (
    <Card boxShadow="lg">
      <CardBody>
        <SkeletonText mt="1" noOfLines={1} spacing="4" skeletonHeight="220" />
        <SkeletonText mt="4" noOfLines={4} spacing="4" skeletonHeight="2" />
      </CardBody>
      <CardFooter pt="0"></CardFooter>
    </Card>
  );
}
