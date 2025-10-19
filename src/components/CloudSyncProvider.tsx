/**
 * 云端数据同步提供者
 * 用途：在应用启动时自动从云端加载最新数据
 */

import { useEffect, useState } from 'react'
import { useDataStore } from '../store/dataStore'
import { checkGistConfig } from '../lib/gistSync'

export default function CloudSyncProvider({ children }: { children: React.ReactNode }) {
  const { syncFromCloud, checkCloudStatus } = useDataStore()
  const [syncStatus, setSyncStatus] = useState<'loading' | 'success' | 'error' | 'warning'>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const initializeData = async () => {
      try {
        setSyncStatus('loading')
        setMessage('正在检查云端配置...')
        
        // 先检查Gist配置
        const hasConfig = checkGistConfig()
        
        if (hasConfig) {
          setMessage('正在检查云端数据...')
          const status = await checkCloudStatus()
          
          if (status.success) {
            setMessage('正在同步最新数据...')
            const syncResult = await syncFromCloud()
            
            if (syncResult.success) {
              setSyncStatus('success')
              setMessage('数据同步完成')
              
              // 2秒后清除状态消息
              setTimeout(() => setMessage(''), 2000)
            } else {
              setSyncStatus('error')
              setMessage(`同步失败: ${syncResult.message}`)
            }
          } else {
            setSyncStatus('error')
            setMessage(`云端连接失败: ${status.message}`)
          }
        } else {
          setSyncStatus('warning')
          setMessage('未配置云端同步 - 使用本地数据')
        }
      } catch (error) {
        setSyncStatus('error')
        setMessage(`初始化错误: ${error instanceof Error ? error.message : '未知错误'}`)
      }
    }

    initializeData()
  }, [syncFromCloud, checkCloudStatus])

  // 在加载期间显示状态
  if (syncStatus === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--pine)] mx-auto mb-4"></div>
          <p className="text-[var(--gray-700)]">{message}</p>
        </div>
      </div>
    )
  }

  // 显示警告状态但不阻止应用运行
  if (syncStatus === 'warning') {
    return (
      <div>
        <div className="bg-blue-50 border border-blue-200 p-3 text-sm text-blue-800 text-center">
          ℹ️ {message} - 前往后台配置云端同步
        </div>
        {children}
      </div>
    )
  }

  // 显示错误状态但不阻止应用运行
  if (syncStatus === 'error') {
    return (
      <div>
        <div className="bg-yellow-50 border border-yellow-200 p-3 text-sm text-yellow-800 text-center">
          ⚠️ {message} - 使用本地缓存数据
        </div>
        {children}
      </div>
    )
  }

  return <>{children}</>
}