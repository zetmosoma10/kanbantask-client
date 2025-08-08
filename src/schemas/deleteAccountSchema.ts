import registerSchema from "./registerSchema";

const deleteAccountSchema = registerSchema.pick({ password: true });

export default deleteAccountSchema;
