import React, { useEffect, useState } from 'react';
import { CalendarDays, Clock3, X } from 'lucide-react';
import { AppointmentRequest } from '../types';
import { trackAppointmentSubmit } from '../utils/analytics';

interface AppointmentModalProps {
  onClose: () => void;
  onSubmit?: (appointment: AppointmentRequest) => Promise<void>;
}

const getLocalDate = () => {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
};

const AppointmentModal: React.FC<AppointmentModalProps> = ({ onClose, onSubmit }) => {
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const appointment: AppointmentRequest = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      date: String(formData.get('date') ?? ''),
      time: String(formData.get('time') ?? ''),
    };

    if (!onSubmit) {
      setMessage('El formulario aún no está conectado a Google Sheets o Calendar. No se registró la cita.');
      return;
    }

    setIsSubmitting(true);
    setMessage('');
    try {
      await onSubmit(appointment);
      trackAppointmentSubmit();
      setMessage('Solicitud enviada. Nos pondremos en contacto contigo para confirmar la cita.');
      form.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo enviar la solicitud. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointment-title"
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar formulario de cita"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
        >
          <X size={20} />
        </button>

        <div className="mb-6 pr-8">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-accent">Óptica Valdespino</p>
          <h2 id="appointment-title" className="text-2xl font-heading font-bold text-primary sm:text-3xl">
            Agenda tu cita
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Déjanos tus datos y el horario que prefieres.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="appointment-name" className="mb-1 block text-sm font-medium text-gray-700">
              Nombre completo
            </label>
            <input
              id="appointment-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={120}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              placeholder="Tu nombre"
            />
          </div>

          <div>
            <label htmlFor="appointment-email" className="mb-1 block text-sm font-medium text-gray-700">
              Correo electrónico
            </label>
            <input
              id="appointment-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              placeholder="tu@correo.com"
            />
          </div>

          <div>
            <label htmlFor="appointment-phone" className="mb-1 block text-sm font-medium text-gray-700">
              WhatsApp o celular
            </label>
            <input
              id="appointment-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={30}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              placeholder="Tu número de contacto"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="appointment-date" className="mb-1 block text-sm font-medium text-gray-700">
                Fecha
              </label>
              <div className="relative">
                <CalendarDays size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="appointment-date"
                  name="date"
                  type="date"
                  min={getLocalDate()}
                  required
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="appointment-time" className="mb-1 block text-sm font-medium text-gray-700">
                Hora
              </label>
              <div className="relative">
                <Clock3 size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="appointment-time"
                  name="time"
                  type="time"
                  required
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
            </div>
          </div>

          {message && (
            <p role="status" aria-live="polite" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-orange-600 disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? 'Enviando...' : 'Solicitar cita'}
          </button>
          <p className="text-center text-xs text-gray-400">
            La solicitud de cita requiere conexión con el sistema de agenda.
          </p>
        </form>
      </section>
    </div>
  );
};

export default AppointmentModal;
