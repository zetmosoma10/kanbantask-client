import registerSchema from "./registerSchema";

const forgotPasswordSchema = registerSchema.pick({ email: true });

export default forgotPasswordSchema;
