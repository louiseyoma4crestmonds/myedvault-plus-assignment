type ModalProps = {
  children: React.ReactNode;
};

function CustomModal(props: ModalProps) {
  const { children } = props;
  return (
    <div className="h-auto inset-50 z-50 space-y-6 w-11/12 laptop:w-3/5 bg-white border rounded-lg   p-4 absolute top-[90px] laptop:top-[50px] laptop:bottom-[150px] left-[15px] laptop:left-[300px] laptop:right-[50px] ">
      {children}
    </div>
  );
}

export default CustomModal;
