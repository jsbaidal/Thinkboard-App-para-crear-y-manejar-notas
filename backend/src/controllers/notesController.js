import Note from "../models/Note.js";

export async function getAllNotes(_, res) {
  // convencion cuando no se usa una variable : _
  try {
    const notes = await Note.find().sort({ createdAt: -1 }); // sort ordena por el mas reciente
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes controller", error);
    res.status(500).json({ message: "Error interno de servidor" });
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const note = new Note({ title, content });
    await note.save();
    res.status(201).json(note);
  } catch (error) {
    console.error("Error en el createNote controller", error);
    res.status(500).json({ message: "Error interno de servidor" });
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body;
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true },
    );

    if (!note) return res.status(404).json({ message: "Nota no encontrada" });
    res.status(200).json(note);
  } catch (error) {
    console.error("Error en el updateNote controller", error);
    res.status(500).json({ message: "Error interno de servidor" });
  }
}

export async function deleteNote(req, res) {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) return res.status(404).json({ message: "Nota no encontrada" });
    res.status(200).json({ message: "Nota eliminada con éxito" });
  } catch (error) {
    console.error("Error en el deleteNote controller", error);
    res.status(500).json({ message: "Error interno de servidor" });
  }
}

export async function getNoteById(req, res) {
  try {
    const { title, content } = req.body;
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ message: "Nota no encontrada" });
    res.status(200).json(note);
  } catch (error) {
    console.error("Error en el getNoteById controller", error);
    res.status(500).json({ message: "Error interno de servidor" });
  }
}
