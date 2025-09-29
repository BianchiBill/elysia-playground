/*
A instância principal está começando a ficar lotada, então podemos mover o manipulador de rotas para um arquivo separado e importá-lo como um plugin.

Neste exemplo vamos nomear de notes.ts
*/


import { Elysia, t } from 'elysia'

export class Note {
    constructor(public data: string[] = ['Moonhalo']) {}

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

export const note = new Elysia()
    .decorate('note', new Note())
    .get('/note', ({ note }) => note.data)
    .get(
        '/note/:index',
        ({ note, params: { index }, status }) => {
            return note.data[index] ?? status(404, 'oh no :(')
        },
        {
            params: t.Object({
                index: t.Number()
            })
        }
    )
