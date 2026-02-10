import usersRepository from "../repositories/users.repository.js";

type CreateUserInput = {
  name: string;
  email: string;
  password: string;
};

type CreateUserOutput = {
  id: string;
  name: string;
  email: string;
};

function createUserService({
  name,
  email,
  password,
}: CreateUserInput): CreateUserOutput {
  const userAlreadyExists = usersRepository.findByEmail(email);

  if (userAlreadyExists) {
    throw new Error("Email já cadastrado");
  }

  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
  };

  const createdUser = usersRepository.create(user);

  return {
    id: createdUser.id,
    name: createdUser.name,
    email: createdUser.email,
  };
}

export default createUserService;
