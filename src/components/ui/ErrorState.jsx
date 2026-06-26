export default function ErrorState({ message }) {
  return (
    <div className="flex justify-center items-center h-96">
      <h2 className="text-xl text-red-500">
        {message}
      </h2>
    </div>
  );
}