function IconCover({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center bg-slate-1 border border-slate-5 p-1 rounded-[3px]">
      {children}
    </div>
  );
}

export default IconCover;
