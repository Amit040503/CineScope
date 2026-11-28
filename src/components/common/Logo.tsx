
import { Film } from "lucide-react";
import { Link } from "react-router";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

function Logo({ size = "md" }: LogoProps) {

  const sizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className="flex items-center gap-2">
      <Film className="text-primary" size={26} />
      <Link to= '/'/>

      <span className={`${sizes[size]} font-bold tracking-tight`}>
        Cine<span className="text-primary">Scope</span>
      </span>
      
    </div>
  );
}

export default Logo;
