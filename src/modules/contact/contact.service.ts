import prisma from "../../config/db";
import { sendContactEmail } from "../../utils/mailer";

export const createContact = async (payload: any) => {
  const contact = await prisma.contact.create({
    data: {
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
    },
  });

  await sendContactEmail({
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    message: payload.message,
  });

  return contact;
};

export const getAllContactsService = async () => {
  return await prisma.contact.findMany({
    orderBy: { createdAt: "desc" },
  });
};
