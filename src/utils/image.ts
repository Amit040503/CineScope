const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export const getPosterUrl= (
    posterPath:string | null,
    size: "w342" | "w500" = "w500"
) =>{
    if(!posterPath){
        return "/placeholder-movie.svg";
    }

    return `${IMAGE_BASE_URL}/${size}${posterPath}`;
}

export const getBackdropUrl= (
    backdropPath:string | null

) =>{
    if(!backdropPath){
        return "";
    }

    return `${IMAGE_BASE_URL}/original${backdropPath}`
}