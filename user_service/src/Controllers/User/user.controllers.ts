import { createId } from "@paralleldrive/cuid2";
import { Request, Response } from "express";
import prisma from "../../Config/db.config";
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, pushToken } = req.body;
    if (!name) {
      res.status(401).json({
        message: "name is required",
      });
      return;
    } else if (!email) {
      res.status(401).json({
        message: "email is required",
      });
      return;
    }
    await prisma.$queryRaw`INSERT INTO "User"(id,name,email) VALUES(${createId()},${name},${email})`;
    res.status(201).json({
      message: "User created success",
    });
  } catch (e) {
    res.status(500).json({
      e,
    });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    console.log(id);
    const user = await prisma.$queryRaw`
    SELECT to_jsonb(u) -'id' AS user_data
      FROM "User" as u WHERE id = ${id}
    `;
    if (!user) {
      res.status(400).json({
        message: "User not found",
      });
    }
    res.status(200).json({
      message: "User Found",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error,
    });
  }
};
