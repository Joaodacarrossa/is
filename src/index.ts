export function is(value: any){
    return{
        even: () => is.even(value),
        odd: () => is.odd(value),
        string: () => is.string(value),
        boolean: () => is.boolean(value),
        number: () => is.number(value),
        float: () => is.float(value),
        integer: () => is.integer(value)
    }
}

is.even = (v: any) => typeof v === "number" && v % 2 === 0
is.odd = (v: any) => typeof v == "number" && v % 2 !== 0
is.string = (v: any) => typeof v === "string"
is.boolean = (v: any) => typeof v === "boolean"
is.number = (v:any) => typeof v === "number" && !Number.isNaN(v)
is.float = (v:any) => typeof v === "number" && !Number.isInteger(v)
is.integer = (v: any) => typeof v === "number" && !Number.isInteger(v)
