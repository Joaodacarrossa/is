# Is

Hello, dev! Here its a lib to verify the type
If type is number, float, string, boolean, etc...

Usage:
```ts
import { is } from "@jdslibs/is"

is(1).odd() //true
is("string").number() //false
is(4.19).float() //true
is(4).integer() //true
is(false).boolean() //true
```

You can use the lib in:
```ts
import Express from "express"
import { is } from "@jdslibs/is"

app = Express()
app.route("/", (res, req => {
    const val1 = "hi!"
    if is(val1).boolean(){ //false
        res.json({ code: 200, message: "Variable 'val1' is a boolean"})
    }else{
        res.json({ code: 500, message: "Variable 'val1' isn't a boolean!"})
    }
}))
```

Do you want install the lib? Its easy! Execute in your CMD/BASH:
```sh
npm i "@jdslibs/is
```

And the lib its installed!

Comunidade Joaodacarrossa Co. (C) All rights reservated
Comunidade Joaodacarrossa Co. (C) Translation from English
The author lib IS its Joaodacarrossa and Comunidade Joaodacarrossa Co.

:3