import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";


@Entity()
@Unique(['email'])
export class usuario{


   @PrimaryGeneratedColumn('uuid')
   id: string;


   @Column()
   email: string;


   @Column()
   password: string;


}
