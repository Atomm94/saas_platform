import { Args, Query, Mutation, Resolver } from '@nestjs/graphql';
import { UserService } from './user.service';
import { User } from './user.type';

@Resolver(() => User)
export class UserResolver {
    constructor(private readonly userService: UserService) {}

    @Query(() => [User])
    async users(): Promise<User[]> {
      return this.userService.findAll();
    }

    @Mutation(() => String)
    createUser(@Args('name') name: string): string {
      return `User ${name} created successfully!`;
    }
}
