import React, { useState, useRef } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { db } from '../firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';

function ContactForm() {
    const [formData, setFormData] = useState({
        email: '',
        message: '',
        file: null
    });
    // Correspondiente a this.state = { enviando: false, mensajeExito: false }
    const [enviando, setEnviando] = useState(false);
    const [mensajeExito, setMensajeExito] = useState(false);

    const [, forceUpdate] = useState();

    const validator = useRef(new SimpleReactValidator({
        className: 'text-danger',
        messages: {
            required: 'Este campo es obligatorio.',
            email: 'Ingrese un correo electrónico válido.',
            min: 'El mensaje es muy corto. Mínimo 10 caracteres.'
        }
    }));

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFormData({ ...formData, file: e.target.files[0] });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validator.current.allValid()) {
            setEnviando(true);
            try {
                // Solo guardamos el nombre del archivo como string, sin subirlo a Storage
                const fileName = formData.file ? formData.file.name : 'Sin archivo adjunto';

                // Usamos la colección 'contactos' como se solicitó
                await addDoc(collection(db, "contactos"), {
                    email: formData.email,
                    message: formData.message,
                    fileName: fileName, // Guardamos solo el nombre
                    createdAt: new Date()
                });

                // Actualizamos el estado de éxito
                setEnviando(false);
                setMensajeExito(true);

                // Limpiamos el formulario
                setFormData({ email: '', message: '', file: null });
                validator.current.hideMessages();

                // Ocultar mensaje de éxito después de unos segundos (opcional pero buena UX)
                setTimeout(() => setMensajeExito(false), 5000);

            } catch (error) {
                console.error("Error al enviar: ", error);
                alert('Hubo un error al enviar el formulario.');
                setEnviando(false);
            }
        } else {
            validator.current.showMessages();
            forceUpdate(1);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card p-4">
                <h3>Formulario de Contacto</h3>
                {mensajeExito && (
                    <div className="alert alert-success">
                        Formulario enviado con éxito!
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            value={formData.email}
                            onChange={handleInputChange}
                            onBlur={() => validator.current.showMessageFor('email')}
                        />
                        {validator.current.message('email', formData.email, 'required|email')}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Mensaje</label>
                        <textarea
                            name="message"
                            className="form-control"
                            rows="3"
                            value={formData.message}
                            onChange={handleInputChange}
                            onBlur={() => validator.current.showMessageFor('message')}
                        ></textarea>
                        {validator.current.message('message', formData.message, 'required|min:10')}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Archivo Adjunto</label>
                        <input
                            type="file"
                            className="form-control"
                            onChange={handleFileChange}
                        />
                        {formData.file && <small className="text-muted">Archivo seleccionado: {formData.file.name}</small>}
                    </div>

                    <button type="submit" className="btn btn-success" disabled={enviando}>
                        {enviando ? 'Enviando...' : 'Enviar'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ContactForm;
