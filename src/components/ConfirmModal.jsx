import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, Description } from '@headlessui/react';
import { useIdioma } from '../i18n/IdiomaContext';
import Mapache from './ui/Mapache';

function ConfirmModal({ isOpen, onClose, onConfirm, title, text, btnCancel, btnAccept, danger = false }) {
    const { t } = useIdioma();
    return (
        <Dialog open={isOpen} onClose={onClose} className='relative z-50'>
            <DialogBackdrop className='fixed inset-0 bg-black/60' />
            <div className='fixed inset-0 overflow-y-auto'>
                <div className='flex min-h-full items-center justify-center p-5'>
                    <DialogPanel className='pixel entra w-full max-w-md bg-panel p-6'>
                        <div className='flex items-start gap-4'>
                            <Mapache animo={danger ? 'triste' : 'normal'} className='w-20 shrink-0' />
                            <div>
                                <DialogTitle className='text-2xl'>{title}</DialogTitle>
                                <Description className='mt-1 text-suave'>{text}</Description>
                            </div>
                        </div>
                        <div className='mt-6 flex flex-wrap justify-end gap-2'>
                            <button type='button' className='boton' onClick={onClose}>
                                {btnCancel ?? t.comun.cancelar}
                            </button>
                            <button type='button'
                                    className={`boton ${danger ? 'boton-peligro' : 'boton-principal'}`}
                                    onClick={onConfirm}
                            >
                                {btnAccept ?? t.comun.confirmar}
                            </button>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
}

export default ConfirmModal;
