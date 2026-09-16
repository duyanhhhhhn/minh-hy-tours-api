import { 
  IsString, 
  IsNotEmpty, 
  IsInt, 
  IsOptional, 
  MaxLength, 
  IsNumber, 
  Min, 
  IsUrl, 
  IsIn
} from 'class-validator';

export class CreateVehicleDto {
  @IsString()
  @IsNotEmpty({ message: 'Tên xe không được để trống' })
  @MaxLength(255)
  name: string;

  // Nếu slug được frontend gửi lên thì để nguyên. 
  // Nếu backend tự động generate từ 'name' thì bạn có thể xóa trường này khỏi DTO.
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  slug: string;

  @IsInt()
  @Min(1, { message: 'Số chỗ ngồi phải lớn hơn 0' })
  seatCapacity: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsUrl({}, { message: 'Image URL không đúng định dạng' })
  @IsOptional()
  @MaxLength(2048)
  imageUrl?: string;

  // Dù database lưu là decimal, JSON body nhận lên thường là number.
  // NestJS sẽ tự parse vào database.
  @IsNumber()
  @Min(0, { message: 'Giá thuê một ngày không được âm' })
  pricePerDay: number; 

  // Giả sử status là 0 (Inactive) hoặc 1 (Active)
  @IsInt()
  @IsIn([0, 1], { message: 'Status chỉ được là 0 hoặc 1' })
  status: number;
}