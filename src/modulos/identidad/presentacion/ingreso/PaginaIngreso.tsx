import { useState, type FormEvent } from 'react';
import { usarIngresarAlSistema } from '../../aplicacion/ingreso/usarIngresarAlSistema.ts';

export function PaginaIngreso() {
  const { ingresarAlSistema, error, enviando } = usarIngresarAlSistema();
  const [email, setEmail] = useState('');
  const [contrasenia, setContrasenia] = useState('');

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    void ingresarAlSistema(email, contrasenia);
  }

  return (
    <main className="ingreso">
      {/* Cancha de ingreso (T20): hace de marco, porque el ingreso no tiene menú. */}
      <div className="ingreso-cancha">
        <img
          className="ingreso-marca"
          src={`${import.meta.env.BASE_URL}cwgym.webp`}
          alt="CW-GYM"
          width={384}
          height={384}
        />
        <p className="ingreso-lema" aria-hidden="true">
          Sistema de Entrenamiento de Gimnasio
        </p>
        <span className="ingreso-franja" aria-hidden="true" />
      </div>
      <form className="tarjeta formulario-ingreso" onSubmit={enviar}>
        <h1>Ingresar al sistema</h1>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={contrasenia}
            onChange={(e) => setContrasenia(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        <button type="submit" className="accion-principal" disabled={enviando}>
          Ingresar
        </button>
      </form>
    </main>
  );
}
