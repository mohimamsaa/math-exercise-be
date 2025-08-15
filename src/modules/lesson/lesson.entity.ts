import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/shared/model/base.entity';

@Entity({ name: 'lessons' })
export class Lesson extends BaseEntity {
  @Column()
  title: string;
}
