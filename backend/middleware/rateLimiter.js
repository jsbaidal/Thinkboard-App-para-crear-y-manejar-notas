import ratelimit from "../config/upstash.js";

export async function rateLimiter(_, res, next) {
  try {
    const { success } = await ratelimit.limit("mi-string");

    if (!success) {
      return res.status(429).json({ message: "muchas solicitudes" });
    }

    next();
  } catch (error) {
    console.error("error del ratelimiter", error);
    next(error);
  }
}
