import { Request, Response } from "express";
import { UpdateUserService } from "../../services/user/UpdateUserService";

class UpdateUserController {
  async handle(req: Request, res: Response) {
    try {
      const userIdToUpdate = req.params.id;
      const requesterId = req.user_id;
      
      const { name, email, password, role } = req.body;

      const updateUserService = new UpdateUserService();

      const updatedUser = await updateUserService.execute({
        id: userIdToUpdate,
        name,
        email,
        password,
        role,
        requesterId,
      });

      return res.json({
      message: "Usuário Atualizado",
      update: updatedUser});
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }

  }
}

export { UpdateUserController };
