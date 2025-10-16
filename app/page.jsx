import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import React from 'react'

const Page = async() => {
  const supabase = await createClient();

  const {data:{user}} = await supabase.auth.getUser();


  return (
    <div className='flex felx-col items-center justify-center h-screen'>
      <form action="/auth/logout" method='post'>
      <Button>Logout</Button>
      </form>
      {JSON.stringify(user , null ,2)}
    </div>
  )
}

export default Page