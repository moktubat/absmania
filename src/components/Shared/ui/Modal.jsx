import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { FaXmark } from "react-icons/fa6";

const Modal = ({ open, onClose, title, children }) => (
  <Transition appear show={open} as={Fragment}>
    <Dialog onClose={onClose} className="relative z-50">
      <Transition.Child
        as={Fragment}
        enter="transition-opacity duration-200"
        enterFrom="opacity-0"
        leave="transition-opacity duration-150"
        leaveTo="opacity-0"
      >
        <div className="fixed inset-0 bg-black/80" aria-hidden="true" />
      </Transition.Child>
      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="transition duration-200 ease-out"
            enterFrom="opacity-0 translate-y-4"
            leave="transition duration-150 ease-in"
            leaveTo="opacity-0 translate-y-4"
          >
            <Dialog.Panel className="w-full max-w-2xl rounded-2xl border border-white/15 bg-ink p-5 text-white shadow-2xl sm:p-8">
              <div className="mb-5 flex items-start justify-between gap-4">
                <Dialog.Title className="text-2xl font-bold">
                  {title}
                </Dialog.Title>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={onClose}
                  className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:text-brand"
                >
                  <FaXmark aria-hidden="true" />
                </button>
              </div>
              {children}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </div>
    </Dialog>
  </Transition>
);

export default Modal;
