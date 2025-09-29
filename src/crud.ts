import { Elysia, t } from 'elysia'
import { openapi } from '@elysiajs/openapi'


(async () => {
    console.log('OPA')
    class Note {
        constructor(public data: string[] = ['Moonhalo']) { }

        add(note: string) {
            this.data.push(note)
            return this.data
        }

        remove(index: number) {
            return this.data.splice(index, 1)
        }

        update(index: number, note: string) {
            return (this.data[index] = note)
        }
    }

    const note = new Elysia()
        .use(openapi())
        .decorate('note', new Note())
        .get('/note', ({ note }) => note.data)
        .put('/note', ({ note, body: { data } }) => note.add(data), {
            body: t.Object({
                data: t.String()
            })
        })
        .get(
            '/note/:index',
            ({ note, params: { index }, status }) => {
                return note.data[index] ?? status(404, 'Not Found :(')
            },
            {
                params: t.Object({
                    index: t.Number()
                })
            }
        )
        .delete(
            '/note/:index',
            ({ note, params: { index }, status }) => {
                if (index in note.data) return note.remove(index)
                return status(422)
            },
            {
                params: t.Object({
                    index: t.Number()
                })
            }
        )
        .patch(
            '/note/:index',
            ({ note, params: { index }, body: { data }, status }) => {
                if (index in note.data) return note.update(index, data)
                return status(422)
            },
            {
                params: t.Object({
                    index: t.Number()
                }),
                body: t.Object({
                    data: t.String()
                })
            }
        ).listen(3000)
})()
