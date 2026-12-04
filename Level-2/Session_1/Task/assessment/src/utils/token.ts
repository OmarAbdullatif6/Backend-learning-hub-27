import jsonwebtoken from "jsonwebtoken";

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  return jsonwebtoken.sign(payload, process.env.JWT_SECRET as string, {expiresIn: "1h",});
};

export const verifyToken = (token: string): TokenPayload => {
  return jsonwebtoken.verify(token, process.env.JWT_SECRET as string) as TokenPayload;
};
