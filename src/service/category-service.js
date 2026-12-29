import{$mainApi} from '../api/http'

export const categoryService ={
    baseKey: 'categories',
    async getAll(){
        const{data}=await $mainApi.get('/categories')
        return data?.data
    }
}

// curl -X 'GET' \
//   'https://edu-market.online/api/v1/categories' \
//   -H 'accept: application/json'