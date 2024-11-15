interface HeaderOverlayProps {
  isConnected: boolean;
}

const HeaderOverlay = ({ isConnected }: HeaderOverlayProps) => (
  <div className="absolute top-0 left-0 right-0 z-10">
    <div className="max-w-6xl mx-auto px-8 pt-8">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200/10">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div
              className={`
                w-3 h-3 rounded-full
                shadow-inner
                transition-all duration-500
                ${isConnected 
                  ? "bg-emerald-400 animate-pulse" 
                  : "bg-rose-400"}
              `}
            />
            <span className={`
              text-sm font-medium
              ${isConnected ? "text-emerald-400" : "text-rose-400"}
            `}>
              {isConnected ? "Connected" : "Disconnected"}
            </span>
          </div>
          
          <div className="flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
              THE PITCH
            </span>
            <span className="mx-4 text-slate-400">|</span>
            <span className="text-slate-400 font-light">Seating Management</span>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="text-sm text-slate-300">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-400" />
            <span className="text-sm text-slate-300">Occupied</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default HeaderOverlay;