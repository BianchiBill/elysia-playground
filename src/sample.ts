import { Elysia, t } from 'elysia'
import { openapi } from '@elysiajs/openapi'

class Note {
  constructor(public data: string[] = ["moonhalo","Bill","2","3","4","5"]){}
}

// sem class
// const app = new Elysia()
//     // Apply the openapi plugin
//     .use(openapi()) // para acessar /openapi
//     .get('/', ({ path }) => path)
//     .get('/ghello', "({ path }) => path")
//     .post('/hello', 'Do you miss me?')
//     .listen(3000)
// console.log(
//   `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
// );


// com class [decorators]
// const app = new Elysia()
//     .use(openapi())
//     .decorate('note', new Note()) 
//     .get('/note', ({ note }) => note.data) 
//     .listen(3000)

    // com class [decorators] / parametro de caminho
// const app = new Elysia()
//     .use(openapi())
//     .decorate('note', new Note())
//     .get('/note', ({ note }) => note.data)
//     .get('/note/:index', ({ note, params: { index } }) => { 
//         return note.data[index] // essa linha contem um "erro" que é um aviso que pode ser qualquer string, o que não queremos
//     }) 
//     .listen(3000)


const app = new Elysia()
    .use(openapi())
    .decorate('note', new Note())
    .get('/note', ({ note }) => note.data)
    .get(
        '/note/:index',
        ({ note, params: { index }, status }) => { // para retornar status code, precisamos adicionar aqui status
            return note.data[index] ?? status(404) // e no return ?? status(statuscode)
            // e para retornar mensagem personalizada basta seguir o exemplos
            // return note.data[index] ?? status(404, 'opa olha aqui a mensagem') 
        },
        { 
            params: t.Object({ 
                index: t.Number() 
            }) 
        } 
    )
    .listen(3000)

/*Elysia provides validation for the following properties:

params - path parameter - https://elysiajs.com/validation.html#params
query - URL querystring - https://elysiajs.com/validation.html#query
body - request body - https://elysiajs.com/validation.html#body
headers - request headers - https://elysiajs.com/validation.html#headers
cookie - cookie - https://elysiajs.com/validation.html#cookie
response - response body - https://elysiajs.com/validation.html#response
*/
