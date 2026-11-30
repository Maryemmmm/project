// entity ? // non DTO : response backendSide 
// une interface est une couche abstraite 

 export interface Conference {
  id:number;
  title: string;
  description: string;
  date: string;
  nbrMax: number;
  nbrReservation: number;
  picture: string;
}