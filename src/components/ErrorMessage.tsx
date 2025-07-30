type Props = {
  message: string;
};

const ErrorMessage = ({ message }: Props) => {
  return (
    <p className="text-base font-semibold text-center text-RED mb-2">
      {message}
    </p>
  );
};

export default ErrorMessage;
