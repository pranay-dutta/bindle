import { authClient } from "@/lib/betterauth/auth-client";
import { Avatar } from "@chakra-ui/react";

const UserIcon = () => {
  const { data: session, isPending } = authClient.useSession();

  if (isPending || !session)
    return (
      <Avatar.Root size="xs">
        <Avatar.Fallback />
      </Avatar.Root>
    );

  const image = session.user.image;
  if (!image)
    return (
      <Avatar.Root size="xs">
        <Avatar.Fallback name={session.user.name} />
      </Avatar.Root>
    );

  return (
    <Avatar.Root size="xs">
      <Avatar.Image src={image} />
    </Avatar.Root>
  );
};

export default UserIcon;
