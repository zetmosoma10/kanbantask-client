import registerSchema from "./registerSchema";

const loginSchema = registerSchema.pick({ email: true, password: true });

export default loginSchema;
