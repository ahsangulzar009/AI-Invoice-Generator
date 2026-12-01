import Hashids from "hashids";


if (!process.env.HASHIDS_SALT) {
  throw new Error('HASHIDS_SALT is not defined in .env')
}

export const hashIdCoder = new Hashids(process.env.HASHIDS_SALT, 16)

export const decode = (id: string) => {
    try {
        const parsedId = Number(hashIdCoder.decode(id));
        if (!parsedId)
            return null;
        return parsedId;
    } catch (error) {
        console.error(error);
        return null;
    }
};

const encode = (id: number | bigint) => hashIdCoder.encode(Number(id));

export const idParser = {
    decode,
    encode
}