const useCardStyle = (WrapperComponent) => {
  return () => {
    return (
      <div className="p-10">
        <WrapperComponent />
      </div>
    );
  };
};

export default useCardStyle;
