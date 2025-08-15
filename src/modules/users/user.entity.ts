import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { BaseEntity } from 'src/shared/model/base.entity';

@Entity({ name: 'users' })
export class User extends BaseEntity {
  @Column()
  userName: string;
}