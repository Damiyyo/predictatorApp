interface LeaguePillProps {
  name: string;
  icon: string;
  id?: number; // Added to handle API logo IDs
  size?: 'sm' | 'lg';
}

export const LeaguePill = ({ name, icon, id, size = 'sm' }: LeaguePillProps) => {
  return (
    <div className={`flex items-center gap-2 bg-[#121212] border border-white/5 rounded-full 
      ${size === 'sm' ? 'px-3 py-1 text-[10px]' : 'px-4 py-2 text-sm'} shadow-inner`}>
      
      {/* If we have an ID, show the official logo, otherwise show the emoji icon */}
      {id ? (
        <img 
          src={`https://media.api-sports.io/football/leagues/${id}.png`} 
          alt={name} 
          className={`${size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5'} object-contain`}
          onError={(e) => {
            // If the image fails, hide it and the parent will show the icon if you want to add logic for that
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <span>{icon}</span>
      )}

      <span className="font-bold tracking-widest text-white/70 uppercase">
        {name}
      </span>
    </div>
  );
};