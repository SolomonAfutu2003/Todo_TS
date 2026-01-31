type deleteBtnProps = {
  onDelete: () => void;
};

const DeleteButton = ({ onDelete }: deleteBtnProps) => {
  return <button onClick={onDelete}>❌</button>;
};

export default DeleteButton;
