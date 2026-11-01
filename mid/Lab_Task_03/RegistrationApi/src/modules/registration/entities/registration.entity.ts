import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "registrations" })
export class Registration {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    name!: string;

    @Column()
    email!: string;

    @Column()
    password!: string;

    @Column()
    age!: string;

    @Column()
    phone!: string;

    @Column()
    type!: string;

    @Column({nullable: true})
    address?: string;

}