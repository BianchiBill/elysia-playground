/* eslint-disable @typescript-eslint/no-floating-promises*/
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/require-await */
import { Elysia, t } from 'elysia'
import { openapi } from '@elysiajs/openapi'
import { note } from './notes'

(async (): Promise<void> => {


    const app = new Elysia()
        .use(openapi())
        .use(note)
        .listen(3000)
})()
