export default function Footer() {
  return (
    <footer className="bg-[#151516] text-[#F5F5F7] py-16 px-6 border-t border-white/10 text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h3 className="font-serif text-2xl md:text-3xl font-light mb-8 opacity-90">
          Forever United. Forever Remembered.
        </h3>
        
        <p className="font-sans text-sm font-medium tracking-[0.2em] uppercase text-white/50 mb-4">
          Starlet Academy 2k26
        </p>
        
        <p className="font-sans text-xs text-white/30">
          &copy; {new Date().getFullYear()} Starlet Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
