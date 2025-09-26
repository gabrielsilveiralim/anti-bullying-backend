import prismaClient from "../../prisma";
import { hash } from "bcryptjs";
import { Role } from "@prisma/client";

interface UpdateUserRequest {
  id: string;           
  name?: string;
  email?: string;
  password?: string;
  role?: Role;          
  requesterId: string;  
}

class UpdateUserService {
  async execute({ id, name, email, password, role, requesterId }: UpdateUserRequest) {
    const existingUser = await prismaClient.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      throw new Error("Usuário não encontrado");
    }

    const requesterUser = await prismaClient.user.findUnique({
      where: { id: requesterId },
    });

    if (!requesterUser) {
      throw new Error("Usuário solicitante não encontrado");
    }

    //verificar se o email novo já está em uso 
    if (email && email !== existingUser.email) {
      const userWithEmail = await prismaClient.user.findFirst({
        where: { email },
      });

      if (userWithEmail) {
        throw new Error("Email já está em uso");
      }
    }

    //atualizar senha, hash
    let passwordHash = undefined;
    if (password) {
      passwordHash = await hash(password, 8);
    }

    //permite mudar role se for admin
    if (role && requesterUser.role !== Role.ADMIN) {
      throw new Error("Apenas administradores podem alterar o papel do usuário");
    }

    const updatedUser = await prismaClient.user.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(email && { email }),
        ...(passwordHash && { password: passwordHash }),
        ...(role && { role }),
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    return updatedUser;
  }
}

export { UpdateUserService };
