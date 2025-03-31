import prisma from "@/app/libs/prismadb";

import getCurrentUser from "./getCurrentUser";

const getConversationById = async (conversationId: string) => {
  try {
    const conversation = await prisma.conversation.findUnique({
      where: {
        id: conversationId,
      },
      include: {
        // messages: {
        //   include: {
        //     sender: true,
        //     seen: true,
        //   },
        // },
        users: true,
      },
    });
    return conversation;
  } catch (error) {
    return null;
  }
};
export default getConversationById;
