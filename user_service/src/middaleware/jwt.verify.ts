import { NextFunction, Request, Response } from "express";

const jwtVerify = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    res.status(401).json({
      message: "Token not provided",
    });
    return;
  }
  const response = await fetch("http://127.0.0.1:5000/validate_token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token }),
  });
  const data = await response.json();
  console.log(data);
  if (data.status === "TokenValid") {
    next();
  } else {
    return res.status(401).json({ message: "Unauthorized" });
  }
};
export default jwtVerify;
