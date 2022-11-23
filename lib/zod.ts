import {z} from "zod"


const genericConstraintForString = z.string().min(8)

// registration schema
const Registration = z.object({
    username : genericConstraintForString,
    name : z.string().min(4),
    email : z.string().email(),
    password : genericConstraintForString,
})

const Login = z.object({
    username: genericConstraintForString,
    password: genericConstraintForString,
})

const validatingRegis = (inputs: unknown) => {
    const result = Registration.safeParse(inputs)
    return result;
}

const validatingLogin = (inputs:unknown) => {
    const result = Login.safeParse(inputs)
    return result;
}

export default {validatingRegis, validatingLogin};