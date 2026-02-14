import React, { forwardRef, useImperativeHandle, useState } from "react";
import styles from "./style.module.css";

const Modal = forwardRef((props, ref) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  useImperativeHandle(ref, () => ({
    open,
    close,
  }));

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={close}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>{props.title || "Modal"}</h2>
        {props.children}
        <button className={styles.closeBtn} onClick={close}>
          Close
        </button>
      </div>
    </div>
  );
});

export default Modal;
