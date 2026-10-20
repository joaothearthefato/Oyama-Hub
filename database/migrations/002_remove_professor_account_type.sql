-- Replace the legacy professor role with the standard student account type.
UPDATE usuarios SET tipo = 'aluno' WHERE tipo = 'professor';

ALTER TABLE usuarios
    MODIFY tipo ENUM('aluno','admin') NOT NULL DEFAULT 'aluno';
