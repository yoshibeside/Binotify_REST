import jwt from "jsonwebtoken"


class JWTLib {
    secret: string;
    whenExpired: string;

    constructor() {
        this.secret = "REDACTED_SECRET"
        this.whenExpired = "1h"
    }

    makeToken(payload: Object): string {
        return jwt.sign(payload, this.secret, { expiresIn: this.whenExpired })
    }

    verify(token:string): any {
        return jwt.verify(token, this.secret)
    }

}

export default new JWTLib();