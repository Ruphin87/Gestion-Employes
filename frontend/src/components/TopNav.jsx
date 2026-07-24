import Avatar from "./Avatar";
import Icon from "./Icon";
import { currentUser } from "../data/mockData";

export default function TopNav({ search, onSearchChange, placeholder = "Search employees, documents..." }) {
  return (
    <header className="flex justify-between items-center h-16 px-6 sticky top-0 z-40 bg-surface shadow-sm">
      <div className="flex items-center w-full max-w-md relative">
        <Icon name="search" size={20} className="absolute left-3 text-outline" />
        <input
          className="w-full bg-surface-container-low border border-outline-variant rounded-full py-2 pl-10 pr-4 font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          placeholder={placeholder}
          type="text"
          value={search ?? ""}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-4">
        <button className="hover:bg-surface-container rounded-full p-2 text-on-surface-variant active:scale-95 transition-transform">
          <Icon name="notifications" />
        </button>
        <button className="hover:bg-surface-container rounded-full p-2 text-on-surface-variant active:scale-95 transition-transform">
          <Icon name="help" />
        </button>
        <div className="h-8 w-[1px] bg-outline-variant mx-1 hidden sm:block" />
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="font-label-md text-label-md text-on-surface">{currentUser.name}</p>
            <p className="font-label-sm text-label-sm text-on-surface-variant">{currentUser.role}</p>
          </div>
          <Avatar name={currentUser.name} color="bg-primary" size="md" status="online" ring />
        </div>
      </div>
    </header>
  );
}
