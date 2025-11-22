import type { Note as NoteType } from '../../types/note'

function Note({ note }: { note: NoteType }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <h1 className="text-xl font-bold">{note.title}</h1>
    </div>
  )
}

export { Note }